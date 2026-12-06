import React from 'react'
import { Link } from 'react-router-dom'

const Topics = (props) => {
  const topics = ["Array","String","Matrix","HashMap","Math","Number","Counting","Sliding Window","Heaps","Greedy","Dynamic programming","Queue","Stack","BFS","Tree","Trie",,"Binary Tree","Graphs","DFS","Searching","Sorting","Linked List","Recursion","BackTracking","Two Pointer"]

  return (
    <div className='flex flex-wrap gap-5 px-10 py-8'>
        {topics.map((topic,idx)=>{
            return (
              <Link to={`/problems/filter/${topic.trim().replace(/\s+/g,"-")}`} key={idx} className={`px-4 py-2 text-xl rounded-lg ${props.curr && props.curr === topic ? "bg-emerald-500 text-white" : "bg-slate-100 text-black"}  shadow-xl `} >{topic}</Link>
            )
        })}
    </div>
  )
}

export default Topics
