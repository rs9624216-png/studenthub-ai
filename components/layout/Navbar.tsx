"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";


export default function Navbar() {


  const [loggedIn, setLoggedIn] = useState(false);

  const router = useRouter();



  useEffect(() => {


    checkSession();



    const {
      data: {
        subscription
      }
    } = supabase.auth.onAuthStateChange(
      () => {

        checkSession();

      }
    );



    return () => {

      subscription.unsubscribe();

    };


  }, []);





  async function checkSession(){


    const {
      data:{
        session
      }
    } = await supabase.auth.getSession();



    setLoggedIn(
      !!session
    );


  }





  async function logout(){


    await supabase.auth.signOut();



    setLoggedIn(false);



    router.push("/");



  }







return (

<header className="sticky top-0 z-50 border-b bg-white shadow-sm">

<div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">


<Link 
href="/"
className="text-2xl font-bold text-indigo-600"
>

StudentHub AI

</Link>




<nav className="flex items-center gap-6">


<Link href="/">
Home
</Link>


<Link href="/about">
About
</Link>


<Link href="/pricing">
Pricing
</Link>


<Link href="/contact">
Contact
</Link>



{

loggedIn ? (


<button

onClick={logout}

className="
rounded-lg
bg-red-600
px-4
py-2
text-white
"

>

Logout

</button>


)

:

(


<Link

href="/login"

className="
rounded-lg
bg-indigo-600
px-4
py-2
text-white
"

>

Login

</Link>


)


}



</nav>


</div>

</header>


);


}