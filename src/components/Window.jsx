import React, {useState, useEffect} from 'react';

 function Window(props){

    const [size, setSize]= useState({
        width: window.innerWidth,
        height: window.innerHeight
    });
    
    useEffect(()=>{
            function sizeHandler(){
                setSize({
                    width: window.innerWidth,
                    height: window.innerHeight
                });
            };
            window.addEventListener('resize',sizeHandler);
            return ()=>{
                window.removeEventListener('resize',sizeHandler);
            }
    },[])


    return (
        <div>
            window size is: <b>{size.width}*{size.height}</b>:
        </div>
    )
 }

export default  Window;