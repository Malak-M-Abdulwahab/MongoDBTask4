const {MongoClient, ObjectId} = require("mongodb")
const url = "mongodb://localhost:27017"
const client = new MongoClient(url)

const dbName = "Task4"

async function performTask(){
    try{
        await client.connect()
        console.log("Connected to database successfully.\n")

        const db = client.db(dbName)
        const users = db.collection("users")
        const userID = "69bc35ab38f7001e4693d40e"

        // 1- Use insertOne to add 2 user documents to a collection. Each document should contain name, age, and city, and display the insertedId in the console.
        await addOneUser(users, "Moustafa", 22, "Alexandria")
        await addOneUser(users, "Islam", 28, "Mansoura")

        // 2- Use insertMany to add at least 10 users to the same collection, ensuring that 5 of them have an age field set to 27. Display the number of inserted documents.
        await addManyUsers(users)

        // 3- Use find to display all documents where the age is 27.
        await findUsers(users)

        // 4- Use limit to display only the first 3 documents where the age is 27.
        await findThreeUsers(users)

        // 5- Use findOne to search for a user using the _id and display the user data if found.
        await findOneUser(users, userID)

        // 6- Use countDocuments to count how many users have age = 27 and display the result.
        await countUsers(users)

        // 7- Use updateOne with $set to update the name of a specific user and $inc to increase the age of that user. Display the number of modified documents.
        await updateOneUser(users, userID)

        // 8- Use updateMany with $inc to increase the age of all users by 5 years.
        await updateManyUsers(users)

        // 9- Use deleteOne to delete a user using the _id and display the number of deleted documents.
        await deleteOneUser(users, userID)

        // 10- Use deleteMany to delete all users that match a specific condition (for example: users with a certain age) and display the number of deleted documents using deletedCount.
        await deleteManyUsers(users)

    }
    catch(err){
        console.log("Error: ", err)
    }
}

async function addOneUser(users, userName, userAge, userCity){
    const result = await users.insertOne({
            name: userName,
            age: userAge,
            city: userCity
    })
    console.log("Inserted ID for " + userName + ": " + result.insertedId)
}

async function addManyUsers(users){
    const result = await users.insertMany([
        {
            name: "Ahmed",
            age: 27,
            city: "Alexandria"
        },
        {
            name: "Sherrif",
            age: 27,
            city: "Alexandria"
        },
        {
            name: "Mai",
            age: 27,
            city: "Cairo"
        },
        {
            name: "Adham",
            age: 27,
            city: "Cairo"
        },
        {
            name: "Adam",
            age: 27,
            city: "Cairo"
        },
        {
            name: "Roaa",
            age: 25,
            city: "Mansoura"
        },
        {
            name: "Youssef",
            age: 23,
            city: "Mansoura"
        },
        {
            name: "Hagar",
            age: 21,
            city: "Mansoura"
        },
        {
            name: "Bilal",
            age: 21,
            city: "Alexandria"
        },
        {
            name: "Mohamed",
            age: 29,
            city: "Cairo"
        }
    ])
    console.log("Inserted ID count: " + result.insertedCount)
}

async function findUsers(users){
    const data = await users.find({age: 27}).toArray()
    console.log("All users aged 27: ", data)
}

async function findThreeUsers(users){
    const data = await users.find({age: 27}).limit(3).toArray()
    console.log("Three users aged 27: ", data)
}

async function findOneUser(users, ID){
    const user = await users.findOne({_id: new ObjectId(ID)})
    if(user){
        console.log("Found user of ID: ", ID);
    }
    else{
        console.log("User not found");
    }
}

async function countUsers(users){
    const count = await users.countDocuments({age: 27})
    console.log("27 year old users: " + count)
}

async function updateOneUser(users, ID){
    const result = await users.updateOne({_id: new ObjectId(ID)}, {$set: {name: "Malouka"}, $inc: {age: 5}})
    console.log("Number of modified documents: " + result.modifiedCount)
}

async function updateManyUsers(users){
    const result = await users.updateMany({}, {$inc: {age: 5}})
    console.log("Number of modified documents: " + result.modifiedCount)
}

async function deleteOneUser(users, ID){
    const result = await users.deleteOne({_id: new ObjectId(ID)})
    console.log("Number of deleted documents: " + result.deletedCount)
}

async function deleteManyUsers(users){
    const result = await users.deleteOne({age: 27})
    console.log("Number of deleted documents: " + result.deletedCount)
}

performTask()