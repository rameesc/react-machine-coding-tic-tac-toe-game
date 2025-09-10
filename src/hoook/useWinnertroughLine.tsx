

export const useWinnerThroughLine=(patten:string)=>{
   console.log(patten,'lll')
   
    switch(patten){

        case "LEFT-BOTTOM-CROSS-TO-RIGHT":
            return {
                rotate:"-45deg",
                top: '120px',
                    left:'0px',
            }
        case "TOP-RIGHT-CROSS-TO-Buttom":
            return {
                rotate:"45deg",
                top: '120px',
                    left:'0px',
            }
        case "TOP-FIRST-rows-LEFT-TO-RIGHT":
            return {
                rotate:"0deg",
                top: '40px',
                    left:'0px',
            }
        case 'TOP-SECOND-rows-LEFT-TO-RIGHT':
            return {
                rotate:"0deg",
                 top: '120px',
                     left:'0px',
            }
        case 'TOP-THREED-rows-LEFT-TO-RIGHT':
            return {
                 rotate:"0deg",
                 top: '200px',
                  left:'0px',
            }
        case 'TOP-First-colums-TO-Buttom':
            return {
                rotate:"90deg",
                left:'-80px',
                 top:'118px',
            }
        case 'TOP-SECOND-colums-TO-Buttom':
            return {
                 rotate:"90deg",
                left:'0px',
                 top:'120px',
            }
        case 'TOP-THEERD-colums-TO-Buttom':
            return {
                 rotate:"90deg",
                left:'80px',
                 top:'120px',
           
            }
    default:
        return {
            rotate:'0deg',
            top:'0px',
            left:'0px'
        }
     }

}