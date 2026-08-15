console.log("for this quarter months are");
let quarter=24;
let b=quarter%4;
if (b==0) {
    a=4;
}else{
    a=b;
}
switch (a) {
    case 1 :
        console.log("Janauary, February, March");
        break;
    case 2:
        console.log("April, May, June");
        break;
    case 3:
        console.log("July, August, September");
        break;
    case 4:
        console.log("October, November, December");
        break;
    default:
        console.log("Not Valid Quarter");
}
