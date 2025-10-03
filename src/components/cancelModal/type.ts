export interface CancelModalProps{
    onPressCancel?:()=>void,
    showModal?:boolean,
    onPressReason:(reason:any)=>void,
    cancelReasonsArray?:string[]
}