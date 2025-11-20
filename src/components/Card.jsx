import React, {useState} from 'react';

function  Card(props){
    const [readmore, setReadMore]= useState(false);
    const description= readmore? props.info : `${props.info.substring(0,200)}....`;
    function readmoreHandler(){
        setReadMore(!readmore);
    }
    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border hover:shadow-xl transition">
            <img src={props.image} className="w-full h-64 object-cover"></img>
            <div className="p-4 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                <h4 className="text-xl font-semibold text-blue-600">{props.price}</h4>
                <h4 className="text-lg font-bold text-gray-800">{props.name}</h4>
            </div>
            <div className="text-gray-700">
                {description}
                <span onClick={readmoreHandler} className="text-blue-600 font-medium ml-2 cursor-pointer">
                    {(readmore)? `ShowLess` : 'ShowMore'}
                </span>
            </div>
            </div>
            <button onClick={()=>props.removetour(props.id)} className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition">Not Intrested</button>
        </div>
    )
}

export default Card;