export interface SaveLocationModalProps{
    showModal:boolean;
    onPress?:()=>void;
    onChangeTextLocation?:React.Dispatch<React.SetStateAction<any>>
    onChangeTextName?:React.Dispatch<React.SetStateAction<any>>
    locationValue?:any
    nameValue?:any
    handleLocationSelect?:React.Dispatch<React.SetStateAction<any>>
    locationEditEnable?:boolean
    onPressSave?:()=>void
    showAlert?:boolean
    hideAlert?:()=>void
}