var human =[
    {
        fullname: 'tanin',
        age: 19,
        gender: 'female',
        hasecar: false,
        jobs: [],
    },
    {
        fullname: 'saman',
        age: 20,
        gender: 'male',
        hasecar: true,
        jobs: ['salesperson'],
    },
];

if(human[0].age >= 18 && human[1].age >= 18 &&
(human[0].hasecar == true || human[1].hasecar == true) &&
(human[0].hasecar == true || human[1].hasecar == true) &&
(human[0].jobs.length < 0 || human[1].jobs.length < 0 )
){
    console.log("thay can get marrid");
}
else{
    console.log("thay can't get marrid");
    
}