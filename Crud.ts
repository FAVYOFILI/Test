
// import express, { Application, Request, Response } from "express"

// interface User {
// id: number,
// lastName: string,
// firstName: string,
// email: string,
// password: string,
// createdAt?: string,
// updatedAt?: string,
// }

// const app: Application = express()
// const port = 3000;

// let Users:User[] = []

// app.get("/", (req:Request, res: Response) =>{
//     res.status(200).json({message: "User gotten successfully", data: Users})
// })


// app.post("/", (req: Request<User>, res: Response) => {
//     const {firstName, lastName, email, password} = req.body

//     const CheckifUsersExists = Users.findIndex((e) => e.email === email)

//     if (CheckifUsersExists === - 1) {
//         if (firstName && lastName && email && password) {
//             const Newuser: User = {
//                 id: Users.length + 1,
//                 firstName,
//                 lastName,
//                 email,
//                 password,
//             }

//             Users.push(Newuser) 
//                 res.status(200).json({message: " User created successfully", data: Newuser})
            
//         }
        

//     } else {
//         res.status(400).json({message: "All fields are required"})
//     }
// })

// app.patch("/", (req: Request<User>, res: Response) => {
//    const {firstName, lastName, email, password} = req.body

//    if (!email) {
//     return res.status(400).json({message: "Email field is required"})

//     }

//     const CurrentUser = Users.find((e) => e.email === email)


//     if (CurrentUser) {
//         if (firstName) CurrentUser.firstName= firstName
//         if(lastName) CurrentUser.lastName = lastName
//         if (email) CurrentUser.email = email

//         res.status(200).json({message: "User updated successfully", data: CurrentUser})
//    } else {
//     return res.status(404).json({message: "User not found"})
//    }
// })

// app.delete("/", (req: Request, res:Response) => {
//     const {email} = req.body

//     if (!email) {
//         res.status(400).json ({message: "Email is required"})
//     }

//     const Findusertodelete = Users.find((e) => e.email === email)

//     if (Findusertodelete) {
//         res.status(404).json({message: "User not Found"})
//     }

//     Users= Users.filter((e) => e.email === email)
//     res.status(200).json({message: "User deleted successfully", data: Users})

// })

// app.all("*", (req: Request, res: Response) => {
//     res.status(404).json({message: "Route does not exist"})
// })

// app.listen(port, () => {
//     console.log(`Server is running at http://localhost:${port}`)
// } ) 



