import  { useEffect } from "react";
import HomeTabs from "../../components/tabs";
import { useRecipeActions, useRecipeState } from "../../providers/imageProvider";
import Loader from "../../components/loader";
import withAuth from "../../hoc/withAuth";


const Home = () => {


    const { recipes , isPending, isError} = useRecipeState();
    
    const { getRecipes } = useRecipeActions();
    useEffect(()=>{

        getRecipes();
        
    },[])
    
    if(isPending){
            return(
                <Loader/>
            )
    }
    if(isError){
        return(
            <h1>Error</h1>
        )
    }
    if(!recipes){
        return(
            <h1>No recepies</h1>
        )
    }
    return (

        <>           <HomeTabs/>
        </>

    );
}

export default withAuth(Home);