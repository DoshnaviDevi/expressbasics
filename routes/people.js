const express = require('express');
const router = express.Router();
//let{people} =
//  createPer require('../data')
const {
    getPeople,
   createPerson,
    createPersonPostman,
    updatePerson,
    deletePerson
} = require('../controllers/people')
//router.get('/',getPeople)
    //,(req,res)=>{
   // res.status(200).json({success: true,data:people})
//router.get('/', createPerson)
//(req,res)=>{
   // res.status(200).json({success: true,data:people}))
//router.post('/api/people', createPersonPostman,)
    //(req,res)=>{
    //const {name} = req.body
   //if(!name){
      //  return res.status(400).json({success:false,msg:'please provide name value'})
   // }
 //   res.status(201).send('Success')
 //router.status(201).send({success:true,person:name})  
//})
//router.post('/postman', updatePerson,)
   // (req,res)=>{
    //const{name} = req.body
    //if(!name){
      //  return res
        //.status(400)
        //.json({success:false,msg:'people provide name value'})
   // }
   // res.status(201).send({success:true,data:[...people,name]})
//})
//router.put('/:id',  deletePerson)
   // (req,res)=>{
    //const{id} = req.params
    //const{name} = req.body
    //console.log(id,name);
    //res.send('hello world')
    //const person = people.find((person)=>{
     //   person.id === Number(id)
      //  if(!person){
        //    return res.status(404)
          //  .json({success:false,msg:`no person with id ${id}`})
        //}
        //const newPeople = people.map((person)=>{
          //  if(person.id === Number(id)){
            //  person.name = name
           // }
           // return person
    //})
    //res.status(200).json({success:true,data:newPeople})
      //  })
    //})
  {/*  router.post('/login',(req,res)=>{
        const{name} = req.body
        if(!name){
            return res.status(200).send(`welcome${name}`)
        }*/}
       // res.status(401).send('please Provide Credentials')
        //res.send('POST')
   // })
   // router.delete('/:id',)
      //  (req,res)=>{
        //const person = people.find((person)=>person.id === Number(req.params.id))
       // if(!person){
         //   return res
          //  .status(404)
           // .json({success:false,msg:`no person with id ${req.params.id}`})
       // }
        //const newPeople = people.filter((person)=>
          //  person.id !==
      //Number(req.params.id))
    
  //  })


  // Database
  router.route('/').get(getPeople).post(createPerson)
  router.route('/postman').post(createPersonPostman)
  router.route('/:id').put(updatePerson).delete(deletePerson)
   module.exports = router