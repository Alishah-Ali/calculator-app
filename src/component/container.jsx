export default function Container(props){
    return(
        <div className="border-2 border-gray-600 rounded-lg w-80 box-border h-auto m-auto p-4 bg-gray-400">{props.children}</div>
    );
}