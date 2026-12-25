// namespace Shapes {
//     export class Circle {
//         constructor(private radius: number) {}
//         area() {
//             return Math.PI * Math.pow(this.radius, 2);
//         }
//     }
// }
namespace invoiceCalc { 
    export namespace invoiceAccount { 
       export class Invoice { 
          public calculateDiscount(price: number) { 
             return price * .60; 
          } 
       } 
    } 
 }