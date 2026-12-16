const asyncHandler=(requestHandler)=>{
    (req,res,next)=>{
      Promise.resolve(requestHandler(req,res,next)).thencatch((err)=>next(err))
    }
}

export {asyncHandler}

// const asyncHandler=(fn)=>async(requestAnimationFrame,resizeBy,next)=>{
//     try {
        
//     } catch (error) {
//         res.starus(error.code||500).json({
//             success:false,
//             message:error.message
//         })
//     }
// }