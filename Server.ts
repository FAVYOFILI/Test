import express, { Application, Request, Response } from "express";

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  createdAt?: string;
  updatedAt?: string;
}

const app: Application = express();
const port = 3000;

app.use(express.json())

let Users: User[] = [
  {
    id: 1,
    firstName: "Favour",
    lastName: " Ofili",
    email: "Favour@gmail.com",
    password: "favy22",
  },
];

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ message: "Users gotten successfully", data: Users });
});


// app.post("/signup", (req: Request, res: Response) => {
//     const UserExist = Users.find((User) => User.email === User.email)
//     if(!UserExist) {
//         res.status(400).json({message: "User already exists"})
//     }

//     const newUser: User = {
//         id: Users.length + 1,
//         firstName,
//         lastName,
//         email,
//         password
//     };
//     Users.push(newUser)

//     res.status(200).json({message: 'User created succcessfully', data: Users})
//     console.log(Users, "Users added")
// });



app.post("/createuser", (req: Request<User>, res: Response) => {
  const { firstName, lastName, email, password } = req.body;

  const FindIfUserExist = Users.findIndex((e) => e.email === email);

  if (FindIfUserExist !== -1) {
    res.status(400).json({ message: "User already exist" });
  }

  if (!firstName || !lastName || !email || !password) {
    res.status(400).json({ message: "All fiels are required" });
  } else {
    const newUser: User = {
      id: Users.length + 1,
      lastName,
      firstName,
      email,
      password
    };

    Users.push(newUser);

    res.status(200).json({ message: "User created Successfully", data: Users });
  }
});

app.patch("/", (req: Request<User>, res: Response) => {
  const { firstName, lastName, email, password } = req.body;
  if (!email) {
    res.status(400).json({ message: "Email field required" });

    const ImmediateUser = Users.find((e) => e.email === email);

    if (ImmediateUser) {
      if (firstName) ImmediateUser.firstName = firstName;
      if (lastName) ImmediateUser.lastName = lastName;
      if (password) ImmediateUser.password = password;
      if (email) ImmediateUser.email = email;

      res
        .status(200)
        .json({ message: "User updated successfully", data: ImmediateUser });
    }
  } else {
    res.status(404).json({ message: "User not Found" });
  }
});

app.delete("/", (req: Request, res: Response) => {
  const { email } = req.body;

  if (!email) {
    res.status(400).json({ message: "Email is required" });
  }

  const Findusertodelete = Users.find((e) => e.email === email);

  if (Findusertodelete) {
    res.status(404).json({ message: "User not Found" });
  }

  Users = Users.filter((e) => e.email === email);
  res.status(200).json({ message: "User deleted successfully", data: Users });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
