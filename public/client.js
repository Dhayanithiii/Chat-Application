const socket = io()

const chatBox = document.getElementById('chat-box');
const usernameInput = document.getElementById('username');
const joinBtn = document.getElementById('JoinBtn')
const messageInput = document.getElementById('messageInput')
const sendBtn = document.getElementById('sendBtn')
const usernameContainer = document.getElementById('username-container')
const messageContainer = document.getElementById('message-container')

let username = ""
 joinBtn.onclick =()=>{
    username =usernameInput.value.trim()
    if(username){
        socket.emit('joinUser',username)
        usernameContainer.style.display = 'none'
        messageContainer.style.display ='block'
    }
 }
 sendBtn.onclick =() => {
    const msg=messageInput.value.trim()

    if(msg){
        socket.emit('chatmessage', msg)
        messageInput.value =''
    }
 }
socket.on('message', (data) => {
    const div=document.createElement('div')
    div.classList.add('message')
    if (data.user === 'System'){
        div.classList.add('system-message')
        div.innerHTML = `<em>${data.text}</em>`
    }else{
        div.innerHTML = `<strong>${data.user}</strong>:${data.text} <span class='time'>${data.time}</span>`
    }
    chatBox.appendChild(div)
    chatBox.scrollTop = chatBox.scrollHeight
 })