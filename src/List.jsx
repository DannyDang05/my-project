function List(){
    const team =[
        {id: 1, name:"Dang Quoc Thai", age:21},
        {id: 2, name:"Le Thanh Phat", age:21},
        {id: 3, name:"Nguyen Ngoc Phuoc",age:21},
        {id: 4, name:"Nguyen Thanh Phong", age:22},
    ];
    const lowAge = team.filter(item => item.age<22);
    const listItems = lowAge.map(item=><li key={item.id}>{item.name} :<b>{item.age}</b></li> )
    return (<ul>{listItems}</ul>)

}
export default List