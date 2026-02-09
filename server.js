const express = require('express')
const http = require('http')
const {Server} = require('socket.io')
const app = express()
const server = http.createServer(app)
const io = new Server(server)

app.use(express.static('public'))

 io.on('connection', (socket) => {
    console.log('A user connected')


socket.on('joinUser',(username)=>{
    socket.username = username
    io.emit('message',{
        user:'System',
        text:`${username} joined the chat`,
        time:getTime()
    })
})
socket.on('chatmessage',(msg)=>{
    io.emit('message',{
        user:socket.username,
        text:msg,
        time:getTime()
    })
})
socket.on('disconnect',()=>{
    if (socket.username){
        io.emit('message',{
            user:'System',
            text:`${socket.username} left the chat`,
            time:getTime()
        })
    }
})
})
function getTime(){
    return new Date().toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'})
}
const PORT = 3000
server.listen(PORT,()=>console.log(`server running on http://localhost:${PORT}`))