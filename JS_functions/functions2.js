//Higher Order functions

function multipleGreet(func, n){
    for(let i=1;i<=n; i++) {
        func();
    }
}

let greet= function(){
    console.log("Hello");
}

multipleGreet(greet, 20);

//Higher Order functions (Returns a Function)

function oddEvenTest(request) {
    if (request =="odd"){
        return function(n){
            console.log(!(n%2==0))
        }
    }
    else if (request == "even"){
        return function(n){
            console.log(n%2==0);
        }
    }
    else {
        console.log("Wrong request")
    }
}

let request="odd";

let func= oddEvenTest(request);

func(3);