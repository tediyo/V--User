import {
  enablePromise,
  openDatabase,
  SQLiteDatabase
} from "react-native-sqlite-storage"

enablePromise(true)

export const connectToDatabase = async () => {
  return openDatabase(
    { name: "bingetRideUser.db", location: "default" },
    () => {
    },
    (error:any) => {
      console.error(error)
      throw Error("Could not connect to database")
    }
  )
}


export const createUserTable = async(db:SQLiteDatabase)=>{

  const userInfoQuery =`
    CREATE TABLE IF NOT EXISTS UsersForUpdating(
      phoneNumber VARCHAR(10),
      name VARCHAR(20),
      email VARCHAR(20),
      profilePicture VARCHAR(300),
      PRIMARY KEY(phoneNumber)

    )`

  try{
    await db.executeSql(userInfoQuery)
  
  }catch(error){
    throw Error(("Failed to create tables"))
  }

}

type userInfoUpdateProfile = {
  phoneNumber: string,
  name: string,
  email: string,
  profilePicture: string | undefined
}

export const addUserForProfileUpdate = async(db:SQLiteDatabase,user:userInfoUpdateProfile)=>{
  const insertQuery=`
  INSERT INTO UsersForUpdating(phoneNumber,name,email,profilePicture) VALUES(?,?,?,?)
  `
  const values =[
    user.phoneNumber,
    user.name,
    user.email,
    user.profilePicture
  ]
  try{
    return await db.executeSql(insertQuery,values)
  
  }catch{
  
  }
  }


  export const updateUserProfile = async(db:SQLiteDatabase,updatedData:userInfoUpdateProfile)=>{

    const updateQuery= `
        UPDATE UsersForUpdating SET name = ?, email = ? profilePicture = ? WHERE phoneNumber = ?
      `
    const values = [
      updatedData.name,
      updatedData.email,
      updatedData.profilePicture,
      updatedData.phoneNumber
    ]

    try {

        return await db.executeSql(`UPDATE UsersForUpdating SET name = ? , email = ? , profilePicture = ? WHERE phoneNumber = ?`,values)


    } catch (error) {
    }

  }

  export const getUpdatedUserById = async(db:SQLiteDatabase,id:any):Promise<any | undefined>=>{

    try {
      const user = []
      const result = await db.executeSql("SELECT * FROM UsersForUpdating WHERE phoneNumber = ?",[id])
      if (result.length > 0) {
        const rows = result[0].rows;
  
        if (rows.length > 0) {
          const user = rows.item(0);
          return user;
        } else {
          return undefined;
        }
      }
    } catch (error) {
      return undefined;
    }
  
  
  }






export const createTables = async (db: SQLiteDatabase) => {
  
  const userInformationQuery = `
    CREATE TABLE IF NOT EXISTS Users(
      phoneNumber VARCHAR(10),
      name VARCHAR(20),
      email VARCHAR(20),
      PRIMARY KEY(phoneNumber)

    )`

  try{
    await db.executeSql(userInformationQuery)

  }catch(error){
    throw Error(("Failed to create tables"))
  }

}

type userInfo={

  name: string,
  phoneNumber: string,
  email: string
}
export const addUser = async(db:SQLiteDatabase,user:userInfo)=>{
const insertQuery=`
INSERT INTO Users(phoneNumber,name,email) VALUES(?,?,?)
`
const values =[
  user.phoneNumber,
  user.name,
  user.email
]
try{
  return db.executeSql(insertQuery,values)

}catch{
}
}

export const getAllUsers = async(db:SQLiteDatabase):Promise<userInfo[] | undefined>=>{
  try {

    const users:userInfo[] = [];
    const results = await db.executeSql("SELECT * FROM Users")
    results?.forEach((result)=>{for(let i=0; i<result.rows.length;i++){
      users.push(result.rows.item(i))
    }
      
    })
    return users
  } catch (error) {
  }
}

export const getUserById = async(db:SQLiteDatabase,id:any):Promise<any | undefined>=>{

  try {
    const user = []
    const result = await db.executeSql("SELECT * FROM Users WHERE phoneNumber = ?",[id])
    if (result.length > 0) {
      const rows = result[0].rows;

      if (rows.length > 0) {
        const user = rows.item(0);
        return user;
      } else {
        return undefined;
      }
    }
  } catch (error) {
    return undefined;
  }


}
