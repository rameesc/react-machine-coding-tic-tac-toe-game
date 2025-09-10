import React, { useEffect, useState } from 'react'
import { useWinnerThroughLine } from '../hoook/useWinnertroughLine'

export const Container = () => {
    const [ticTacBox,setTicTacBox]=useState(Array(9).fill(null))
    const [starter,setStarter]=useState(true)
    // const [marking,setMarking]=useState<Record<number,string> >({})
    const [win,setWin]=useState({title:'Keep Play',isWin:false, postion:'null'})
    

    const {rotate,left,top}=useWinnerThroughLine(win.postion)

   
    console.log(ticTacBox)

    const winnerCalculation=[
        {
            postion:'TOP-FIRST-rows-LEFT-TO-RIGHT',
            patten:[0,1,2]
        },
        {
            postion:'TOP-SECOND-rows-LEFT-TO-RIGHT',
            patten:[3,4,5]
        },
        {
            postion:'TOP-THREED-rows-LEFT-TO-RIGHT',
            patten:[6,7,8]
        },
        {
            postion:'TOP-First-colums-TO-Buttom',
            patten: [0,3,6],
        },
        {
            postion:'TOP-SECOND-colums-TO-Buttom',
            patten: [1,4,7],
        },
        {
            postion:'TOP-THEERD-colums-TO-Buttom',
            patten: [2,5,8],
        },
        {
            postion:'TOP-RIGHT-CROSS-TO-Buttom',
            patten: [0,4,8],
        },
        {
            postion:'LEFT-BOTTOM-CROSS-TO-RIGHT',
            patten:  [6,4,2],
        },
        
       
    ]

   

    useEffect(()=>{

       
       
       

         for(let i=0 ;i < winnerCalculation.length; i++){
             

           
           

                const [a,b,c]=winnerCalculation[i].patten
                const position=winnerCalculation[i].postion

               

                if(ticTacBox[a] && ticTacBox[b]==ticTacBox[a] && ticTacBox[c]==ticTacBox[b]){
                    setWin({
                        title:`winner is ${ticTacBox[a]}`,
                        postion:position,
                        isWin:true
                    })
                    return 
                }

            
          
        }

        if(!ticTacBox.includes(null)){

             setWin({title:"Game Over",isWin:false,postion:'null'})
                return alert('Game is Over')

        }

    },[starter])

  

    const handlerBox=(i:number)=>{

        if(win.isWin){
         
            return alert('Game is over')
        }

       
        setTicTacBox((pre)=>{
          

            const newV=[...pre]
            newV[i]=starter?'X':'O'

            return newV
        })


        //all boxes filled or not

       

            if(!ticTacBox.includes(null)){

                setWin({title:"Game Over",isWin:false,postion:'null'})
                return alert('Game is Over')
           }


        //already existing or not


        // if(marking[i]){

                 
        //  alert(`${marking[i]} already is here`)
        // setStarter((p)=>p)
        //  return;

        // }
        
        // setMarking((pre)=>{
        //       const value=starter=='O'?'X':"O"
        //      return  {...pre,[i]:value}


        // })
        setStarter((p)=>!p )

      
    }

    const handlerRestart=()=>{
         setStarter((p)=>!p)
        //  setMarking({})
         setWin({title:'Start to play',isWin:false,postion:'null'})
         setTicTacBox(Array(9).fill(null))
        
    }
  return (
    <div className='conatiner'>
        <div className='game-description'>
             <p
              style={{color:win.isWin?"green":"blue"}}
              className='winner'>{win.title}</p>
              <div className='outer-plays'>
              <div className='player'>
                <span style={{color:'red'}}>player :</span>
                <p >{starter ?'Now player X turn':'Now player O turn'}</p>
              </div>
              {/* <div className='player'>
                <span style={{color:'green'}}>O :</span>
                <p>{starter=='X' ?'Now play O':'stop To play '}</p>
             </div> */}
            </div>
           
        </div>
        <div className='tic-tac-container'>
           {ticTacBox.map((_,index)=>(
            <div key={index} className='box'>
                <button 
                disabled={ticTacBox[index]!==null}
                style={{color:ticTacBox[index]=='X'?'red':'green'}} 
                onClick={()=>handlerBox(index)}>
                    {ticTacBox[index] }
                </button>
            </div>
           ))}
          {win.isWin  && <div 
          style={{
            top:top,
            left:left,
            transform:`rotate(${rotate})`,
            background: starter?'red':'green'
          }} 
          className='line-Trought'/>}
        </div>
        <button className='restart' onClick={handlerRestart}>Restart</button>
    </div>
  )
}
