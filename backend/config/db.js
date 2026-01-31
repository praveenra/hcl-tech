const db = require('mongoose');

const URL = process.env.URI;
const DBNAME = process.env.DATABASE

const connectionDB = async () =>{
    try{
     db.connect(URL+'/'+DBNAME)
    .then((res) => console.log('DB connected success!!'))
    }catch(err){
     console.error('Connection error: ' + err)
     process.exit(1);
    }
}

module.exports = connectionDB