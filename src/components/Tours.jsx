
import Card from './Card';
function  Tours(props){
    return (
        <div className="w-full flex flex-col items-center py-10 bg-gray-100 min-h-screen">
            <div className="my-6">
                <h2 className="text-4xl font-bold text-blue-700 tracking-wide "> Plan with Love </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto w-[90%] max-w-6xl">
             { 
               props.tour.map( (eachcity)=>{
                return <Card key={eachcity.id} {... eachcity} removetour={props.removetour}> </Card> 
               })
               }
            </div>
        </div>
    );
}

export default Tours;