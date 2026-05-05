const express = require('express')
const app = express()
const people = require('./routes/people')
const auth = require('./routes/auth')
//let {people} = require('./data')
//static assests
app.use(express.static('./methods-public'))
//parse form data
app.use(express.urlencoded({extended:false}))
//parse.json
app.use(express.json())
app.use('/api/people',people)
app.use('/login',auth)
//app.post('/login',(req,res)=>{
  //  const{name} = req.body
   // if(name){
     //   return res.status(200).send(`welcome${name}`)
   // }
    //res.status(401).send('please Provide Credentials')
    //res.send('POST')
//})
app.listen(5005,()=>{
    console.log('server is listening on port 5005....')
})