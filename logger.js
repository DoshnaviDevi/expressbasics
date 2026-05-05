
const logger = (req,res,next)=>{
  const url = req.url
  const method = req.method
  const timer = new Date().getFullYear()
  console.log(url,method,timer)
next()
}
module.exports = logger