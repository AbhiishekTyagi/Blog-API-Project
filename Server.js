import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

//Constant 
const app=express();
const port=10000;
const API_URL="http://localhost:12000";
 
//Use the Middleware
app.use(express.static('public'));
app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json());

//Route to render the main page
app.get("/",async(req,res)=>{
   try{
    const response=await axios.get(API_URL +"/posts");
    const post=response.data;
    res.render("index.ejs",{posts:post});
   }catch(error){
    res.status(500).json({error:"Error fetching posts"});
   }
});

// Route to render the new post page
app.get("/new", (req, res) => {
    res.render("modify.ejs", { heading: "New Post", submit: "Create Post" });
  });


// Actually send the real post data to API Create a new post
app.post("/api/posts", async (req, res) => {
    try {
      //Api Request
      const response = await axios.post(`${API_URL}/posts`, req.body);
      console.log(response.data);
      res.redirect("/");
    } catch (error) {
      res.status(500).json({ message: "Error creating post" });
    }
  });
 //To handle the edit button action(for only show this post on new page want you edit)
  app.get("/edit/:id", async (req, res) => {
    try {
      //Api Request
      const response = await axios.get(`${API_URL}/posts/${req.params.id}`);
      console.log(response.data);
      res.render("modify.ejs", {
        heading: "Edit Post",
        submit: "Update Post",
        post: response.data,
      });
    } catch (error) {
      res.status(500).json({ message: "Error fetching post" });
    }
  });

// Partially update a post
app.post("/api/posts/:id", async (req, res) => {
    console.log("called");
    try {
      const response = await axios.patch(
        `${API_URL}/posts/${req.params.id}`,
        req.body
      );
      console.log(response.data);
      res.redirect("/");
    } catch (error) {
      res.status(500).json({ message: "Error updating post" });
    }
  });

// Delete a post
app.get("/api/posts/delete/:id", async (req, res) => {
    try {
      await axios.delete(`${API_URL}/posts/${req.params.id}`);
      res.redirect("/");
    } catch (error) {
      res.status(500).json({ message: "Error deleting post" });
    }
  });

//Start the server 
app.listen(port,()=>{
    console.log(`Start ther server on ${port}`);
});