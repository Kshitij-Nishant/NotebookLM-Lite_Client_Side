import {auth} from "@clerk/nextjs/server";
import { redirect } from 'next/navigation';

async function HomePage() {

  // API calls
  // Store Results
  // Render stored results as a list

  // CRUD

  const {userId} = await auth(); // we await bec this will be async operation bec it looks at authentication related cookie stored in the browser. 
  // In JS, anytime we await an operation we need to add async to function name, very similar to python.

  if (userId) {
    redirect("/projects");
  } 
  else {
    redirect("/sign-in");
  }
}

export default HomePage;