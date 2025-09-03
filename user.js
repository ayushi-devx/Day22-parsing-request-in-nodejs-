const fs=require('fs');
 const userrequesthandler=(req,res)=>{
    console.log(req.url,req.method);
    if(req.url==='/'){
        res.setHeader('Content-Type','text/html');
        res.write('<html>');
        res.write('</html>');
       res.write('<body><h1>welcome in home page</h1>');
       res.write('<form action="/submit-details" method="POST">');
       res.write('<input type="text"   name="username" placeholder="enter name" /><br>');
       res.write('<label  for="male">male</label>');
       res.write('<input type="radio" id="male" name="gender" value="male"/> ');
       res.write('<label  for="female">female</label>');
       res.write('<input type="radio" id="female" name="gender" value="female"/> ');
       res.write('<button>submit</button>')

       res.write('</form>')

       res.write('</body>');
       return res.end();
       
    }
    else if(req.url.toLowerCase()==='/submit-details' && req.method=="POST"){
        const body=[];
         
        req.on("data",(chunk)=>{
            console.log(chunk);
            body.push(chunk);
        })
        // chunk aane kab bnd ho gye
        req.on("end",()=>{
            const fullbody=Buffer.concat(body).toString(); 
            // jitne bhi chunks h unhe concat krke doo->buffer.concat
            console.log(fullbody);
           const params= new URLSearchParams(fullbody);
           //yeh mujhe entries de rha h
           //decode ke liye
        //    ek ek krke key val dena start kro
        // un key value ko json object m rakh lete h
        // one way 
        //    const bodyobject={}
        //    for(const[key,value] of params.entries()){
        //     bodyobject[key]=value;
        //    }
        //    console.log(bodyobject);
         const bodyobject=Object.fromEntries(params);
        //  params se entries nikal lena , entries se object bna lena
        console.log(bodyobject);
        fs.writeFileSync("user.txt",JSON.stringify(bodyobject))
        // write krne ke liye string chhye
        // client se request ko file operation m kiya
            
        })

        fs.writeFileSync('user.txt',"ayushi");
        res.statusCode=302;
        res.setHeader('Location','/');
        return res.end();
    }
       
    else{
        res.setHeader('Content-Type','text/html');
    res.write('<html>');
    res.write('</html>');
    res.write('<body><h1>learing node js</h1></body>');
     return res.end();
    }

}
module.exports=userrequesthandler;
