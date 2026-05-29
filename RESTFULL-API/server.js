 const mysql= require('mysql2');
 const express=require("express")
 const cors=require('cors')
 const bodyParser=require('body-parser')
 const bcrypt=require('bcrypt');

 const app=express();
 app.use(cors());
 app.use(bodyParser.json())

app.listen(9000, function(){
    console.log('server is running');
})

const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:"CIT"
})
db.connect(function(err){
    if(err)throw err;
    console.log("DB connected");
})
// route for insert
app.post('/add', function(req, res){// http://localhost:9000/add
    const{name, email, phone}=req.body;
    const sql="insert into student(name, email, phone) values(?, ?, ?)";

    db.query(sql, [name, email, phone], function(err){
        if(err) throw err;
        res.send('Student added');
    })
})

//route for selecting all
app.get('/select', function(req,res){// http://localhost:9000/select
    const sql="select * from student";
    db.query(sql, function(err,result){
    if(err) throw err;
    res.send(result);

    })
    })
    //route for delete
    app.delete('/delete/:id', function(req,res){// http://localhost:9000/delete/2
        const sql="delete from student where id=?";
        db.query(sql,[req.params.id], function(err,result){
        if(err) throw err;
        res.send("deleted");
        })

        })
      // route for update
app.put('/update/:id', function(req, res) { // http://localhost:9000/update/3
  const { name, email, phone } = req.body;  

  const sql = "UPDATE student SET name = ?, email = ?, phone = ? WHERE id = ?";
  
  db.query(sql, [name, email, phone, req.params.id], function(err) {
    if (err) throw err;
    res.send('Updated successfully');
  });
}); 
// Register user

app.post('/register',function(req,res){// http://localhost:9000/register
    const{username, password}=req.body;
    bcrypt.hash(password, 10,function(err,hash){
    const sql="insert into users(username,password)values(?,?)";
    db.query(sql,[username,hash], function(err){
        if(err)throw err;
        res.send("user registered")
    })

    })

})
// LOGIN
app.post('/login', function(req, res){// http://localhost:9000/login
    const{username, password}=req.body;
    const sql="select * from users where username=?";
    db.query(sql, [username], function(err, result){
        if(result.length>0){
            bcrypt.compare(password,result[0].password, function(err,match){
                if(match){
                    res.send('LOGIN SUCCESSFULLY');

                }
                else{
                    res.send("wrong username or password");
                }
            });
        
    
            
        }
        else{
            res.send('NO user found');
        }

    })
})