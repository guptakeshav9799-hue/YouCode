const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '.env') })

const express = require('express')
const app = express()

const JWT_SECRET = process.env.JWT_SECRET
if (!JWT_SECRET) {
    throw new Error('JWT_SECRET environment variable is required')
}


const cors = require('cors');


const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const cookieParser = require('cookie-parser')


const userModel = require('./models/user')
const problemModel = require('./models/problem')

const fs = require("fs");
const { exec } = require("child_process");

const problem = require('./models/problem');


app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true
  })
);

console.log(__dirname); 

app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }));

app.get('/',(req,res)=>{
    
    res.send("hello")
})

app.post('/user/create',async (req,res)=>{
    const {name,email,password} = req.body

    let user = await userModel.findOne({email})

    if(user)
        return res.status(400).json({ message: 'User already exists' });

    bcrypt.genSalt(10,(err,salt)=>{
        bcrypt.hash(password,salt,async (err,hash)=>{
            let createdUser = await userModel.create({
                email,
                name,
                password : hash
            })

            let token = jwt.sign({email:email,id:createdUser._id},JWT_SECRET)
            res.cookie("curruser" , token,{
                sameSite: "lax",
                domain: "localhost",
                path: "/"
            })
            return res.status(201).json({
                success: true,
                message: "User created successfully"
            });
        })
    })


})

app.post('/logout',(req,res)=>{
    res.clearCookie("curruser",{
        sameSite: "lax",
        domain: "localhost",
        path: "/"
    })

    return res.json({
        success: true,
        message: "Logged out"
    })
})

app.post('/user/login',async (req,res)=>{
    const {email,password} = req.body

    let user = await userModel.findOne({email})

    if(!user)
        return res.json({ message: 'Please check your email and password ' });

    bcrypt.compare(password,user.password,(err,result)=>{
        if(result){
            let token = jwt.sign({email:email,id:user._id},JWT_SECRET)
            res.cookie("curruser" , token,{
                sameSite: "lax",
                domain: "localhost",
                path: "/"
            })
            return res.status(200).json({
                success: true,
                message: "User logged in successfully"
            });
        }
        else{
            res.json({ message: 'Please check your email and password ' });
        }
    })
})

app.get('/loggedin/user', isLoggedIn ,async (req,res)=>{
    const user = await userModel.findOne({_id:req.user}).populate('submissions.problem')

    res.json(user)
})

function isLoggedIn(req,res,next) {
    const token = req.cookies.curruser

    if(!token)
        return res.status(401).json({ loggedIn: false });

    const data = jwt.verify(token,JWT_SECRET)
    req.user = data.id 
    next()
}


app.get('/read',async (req,res)=>{
    const users = await userModel.find()
    // const problems = await problemModel.find()
    res.send({users})
})

app.get('/problems',isLoggedIn,async (req,res)=>{

    

    const user = await userModel.findOne({_id : req.user})
    
    let problems = await problemModel.find()
    let solved = []
    for(let i = 0 ; i<problems.length ; i++){
        const idx = user.submissions.findIndex((sub)=>sub.problem.toString() === problems[i]._id.toString())
        if(idx !== -1)
            solved.push(true)
        else
            solved.push(false)
    }
    

    res.json({problems,solved})
})


app.get('/problem/:id',isLoggedIn,async (req,res)=>{

    
    const user = await userModel.findOne({_id:req.user})
    if (!user.submissions)
        user.submissions = [];

    const idx = user.submissions.findIndex((sub)=>sub.problem.toString() === req.params.id)

    let solved = false
    if(idx !== -1)
        solved = true

    const problem = await problemModel.findOne({_id:req.params.id})
    res.json({problem,solved})
})

function run(cmd) {
  return new Promise(resolve => {
    exec(cmd, { timeout: 3000 }, (err, stdout, stderr) => {
      if (err) return resolve(stderr || "RUNTIME_ERROR");
      resolve(stdout);
    });
  });
}

function normalize(str = "") {
  return str.trim().replace(/\r/g, "").replace(/\s+/g, " ");
}

app.post('/runcode',isLoggedIn,async (req,res)=>{
    const { id ,code, testCases } = req.body;

    const problem = await problemModel.findOne({_id:id})
    // console.log(problem)
    

     const finalCode = `
#include <bits/stdc++.h>
using namespace std;

${problem.header || ""}

${code}

${problem.template}
`;

    fs.writeFileSync(path.join(__dirname, "user.cpp"), finalCode);

    const compile = await run(`g++ user.cpp -o code`);
    if (compile === "RUNTIME_ERROR")
      return res.json({ results:[{ passed:false, error:"COMPILATION_ERROR"}] });

    let results = [];
    for (let tc of testCases) {
    
    fs.writeFileSync("input.txt", tc.input);
    let out = await run(`code.exe < input.txt`);

      if (out === "RUNTIME_ERROR") {
        results.push({ passed:false, error:"RUNTIME_ERROR", input:tc.input });
        continue;
      }

      out = normalize(out);
      const exp = normalize(tc.output);

      results.push({
        input: tc.input,
        output: out,
        expected: exp,
        passed: out === exp,
        error:compile || ''
      });
    }

    fs.unlinkSync("user.cpp");
    if (fs.existsSync("code.exe"))
        fs.unlinkSync("code.exe");

    res.json({ results });

})

app.post('/submitcode',isLoggedIn,async (req,res)=>{
    const {code,id} = req.body


    const problem = await problemModel.findOne({_id:id})
    if (!problem)
         return res.status(404).json({ msg: "Problem not found" })

    const finalCode = `
#include <bits/stdc++.h>
using namespace std;

${problem.header || ""}

${code}

${problem.template}
`;


    fs.writeFileSync("user.cpp",finalCode)

    const compile = await run(`g++ user.cpp -o code`);
    if (compile === "RUNTIME_ERROR")
      return res.json({ results:[{ passed:false, error:"COMPILATION_ERROR"}] });

    let allPassed = true;

    for (let tc of problem.testCases) {
        fs.writeFileSync("input.txt", tc.input);
        let out = await run("code.exe < input.txt");
        

        if (out === "RUNTIME_ERROR") {
            allPassed = false;
            break;
        }

        out = normalize(out);
        const exp = normalize(tc.output);

        if (out !== exp) {
            allPassed = false;
            break;
        }
    }

    if (!allPassed)
        return res.json({ status: "WA" });

    const user = await userModel.findOne({_id:req.user})
    

    if (!user.submissions)
        user.submissions = [];

    const idx = user.submissions.findIndex((sub)=>sub.problem.toString() === id)

    if(idx === -1){
        user.submissions.push({
            problem : id,
            code
        })
    }
    else{
        user.submissions[idx].code = code;
    }
    await user.save()



    fs.unlinkSync("user.cpp");
    if (fs.existsSync("code.exe"))
        fs.unlinkSync("code.exe");

    return res.json({status:"AC"})
    
})

app.get('/leaderboard',async (req,res)=>{
    const users = await userModel.find().populate('submissions.problem')
    users.sort((a, b) => b.submissions.length - a.submissions.length);

    res.json(users)
})

app.get('/getsubmitted',isLoggedIn,async (req,res)=>{
    const user = await userModel.findOne({_id:req.user}).populate('submissions.problem')

    res.json(user.submissions)
    
})

app.get('/problems/filter/:id',isLoggedIn,async (req,res)=>{
    let {id} = req.params
    id = id.replace(/-/g," ")

    const user = await userModel.findOne({_id : req.user})
    
    const problems = await problemModel.find({topics:id})

    let solved = []
    for(let i = 0 ; i<problems.length ; i++){
        const idx = user.submissions.findIndex((sub)=>sub.problem.toString() === problems[i]._id.toString())
        if(idx !== -1)
            solved.push(true)
        else
            solved.push(false)
    }

    res.json({problems,solved})
})

app.get('/problems/difficulty/:id',isLoggedIn,async (req,res)=>{
    const {id} = req.params
    const problems = await problemModel.find({difficulty:id})

    const user = await userModel.findOne({_id:req.user})

    let solved = []
    for(let i = 0 ; i<problems.length ; i++){
        const idx = user.submissions.findIndex((sub)=>sub.problem.toString() === problems[i]._id.toString())
        if(idx !== -1)
            solved.push(true)
        else
            solved.push(false)
    }

    res.json({problems,solved})
    
})




app.listen(3000);