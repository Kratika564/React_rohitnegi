//const { createElement } = require("react");

//create element thorough js
// const header1=document.createElement('h1')
// header1.innerText='Hello Coder Army';
// header1.style.backgroundColor='blue'
// header1.style.fontsize='30px'
// header1.style.color='white'
// const root=document.getElementById('root')
// root.append(header1)
// const header2=document.createElement('h1')
// header2.innerText='kaise ho aap log';
// header2.style.backgroundColor='pink'
// header2.style.fontsize='20px'
// header2.style.color='white'
// root.append(header2)
//now create it using function
const React={
    createElement:function(tag,styles,children)
    {
        const element=document.createElement(tag)
        if(typeof children==='object')
        {
            for(let val of children)
                element.append(val);
        }
        else
        element.innerText=children
        for(let key in styles)
        {
           element.style[key]=styles[key];
        }
        return element
    }
}
const reactdom={
    render:function(element,root)
    {
        root.append(element)
    }
}

const header1=React.createElement('h1',{fontsize:"30px",backgroundColor:'blue',color:'white'},"i love my mummy&papa")
reactdom.render(header1,document.getElementById('root'))

//create 2nd heading
const header2=React.createElement('h1',{fontsize:"25px",backgroundColor:'black',color:'white'},"i also love my both brothers")
reactdom.render(header2,document.getElementById('root'))

//now create a unordered list
const l1=React.createElement('li',{},"HTML")
const l2=React.createElement('li',{},"CSS")
const l3=React.createElement('li',{},"JS")
const Ul=React.createElement('ul',{fontSize:"30px", backgroundColor:"pink", color:"white"},[l1,l2,l3])
reactdom.render(Ul,document.getElementById('root'))
