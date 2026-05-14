import * as db from "./data/db.js"
import express from 'express'

const PORT = 3080
const app = express()

app.use(express.json())

app.get("/posts", (req, res) => {
    const posts = db.getAllPosts()
    res.status(200).json(posts)
})

app.get("/posts/:id", (req, res) => {
    const post = db.getPostById(+req.params.id)
    if (!post)
    {
        return res.status(404).json({error: "Poszt nem található"})
    }
    res.status(200).json(post)
})

app.post("/posts", (req, res) => {
    const {title, content} = req.body
    if (!title || !content)
    {
        return res.status(400).json({error: "Poszt adat hiány"})
    }
    const saved = db.savePost(title, content)    
    const post = db.getPostById(saved.lastInsertRowid)
    res.status(201).json(post)
})

app.delete("/posts/:id", (req, res) => {
    const post = db.getPostById(+req.params.id)
    if (!post)
    {
        return res.status(404).json({error: "Poszt nem található"})
    }    
    db.deletePost(+req.params.id)
    res.status(204).send()
})

app.listen(PORT, () => {
    console.log(`Server runs on port ${PORT}`)
})