(()=>{
const rows=[];
const add=(component,question,answer,wrong,explanation,stimulus="")=>{
 const vals=[String(answer),...wrong.map(String)].slice(0,4),shift=rows.length%4;
 const opts=vals.map((v,i)=>({letter:"ABCD"[(i+shift)%4],text:v}));
 rows.push({component,question,opts,correct:opts.find(o=>o.text===String(answer)).letter,explanation,stimulus});
};
for(let i=1;i<=5;i++){
 let x=4+i,b=3+i,k=2+i%3;
 add("Álgebra y funciones","Resuelve "+k+"x + "+b+" = "+(k*x+b)+". ¿Qué valor de x satisface la igualdad?",x,[x+2,x-1,x*2],"Al sustituir x en la expresión, se obtiene "+(k*x+b)+".");
 let price=40000+i*10000,pct=10+i*2,disc=price*pct/100;
 add("Porcentajes","Un artículo cuesta $"+price+" y tiene un descuento del "+pct+" %. ¿Cuánto se paga?","$"+(price-disc),["$"+(price-disc+5000),"$"+(price-disc-4000),"$"+price],"Se calcula el descuento multiplicando el precio por el porcentaje y se resta al precio inicial.");
 let n=4+i,rate=3+i;
 add("Proporcionalidad","Una máquina produce "+(n*rate)+" piezas en "+n+" horas. Si mantiene el ritmo, ¿cuántas produce en "+(n+2)+" horas?",rate*(n+2),[rate*(n+1),rate*(n+2)+rate,n+2],"La razón constante es "+rate+" piezas por hora.");
 let nums=[i+2,i+4,i+4,i+7,i+9],med=nums[2];
 add("Estadística","Los datos ordenados son "+nums.join(", ")+". ¿Cuál es la mediana?",med,[nums[0],nums[4],nums[1]+nums[2]],"En cinco datos ordenados, la mediana es el valor central.");
 let total=8+i*2,favorable=2+i;
 add("Probabilidad","En una bolsa hay "+favorable+" fichas azules y "+(total-favorable)+" rojas. ¿Cuál es la probabilidad de sacar una azul?",favorable+"/"+total,[(total-favorable)+"/"+total,"1/"+total,favorable+"/"+(total-favorable)],"La probabilidad es casos favorables sobre el total: "+favorable+" de "+total+".");
 let base=5+i,altura=base+3;
 add("Geometría","Un triángulo tiene base "+base+" cm y altura "+altura+" cm. ¿Cuál es su área?",(base*altura/2)+" cm²",[(base*altura)+" cm²",(base+altura)+" cm²",(base*altura/2+base)+" cm²"],"El área de un triángulo es base por altura dividido entre dos.");
 let m=i+1,y0=2+i,y1=y0+m*3;
 add("Funciones lineales","Una recta pasa por (0, "+y0+") y (3, "+y1+"). ¿Cuál es su pendiente?",m,[m+1,m-1,y1-y0],"La pendiente es el cambio vertical dividido entre el horizontal: ("+y1+" − "+y0+")/3 = "+m+".");
 let a=2+i,exp=i%3+2,val=a*Math.pow(10,exp);
 add("Notación científica","¿Cómo se expresa "+val+" en notación científica?",a+" × 10^"+exp,[(a*10)+" × 10^"+(exp-1),a+" × 10^"+(exp+1),(a/10)+" × 10^"+(exp+1)],"El primer factor debe ser mayor o igual que 1 y menor que 10.");
 let x1=2+i,x2=5+i;
 add("Sistemas de ecuaciones","Si x + y = "+(x1+x2)+" y x = "+x1+", ¿cuánto vale y?",x2,[x1,x1+x2,x2+2],"Se reemplaza x por "+x1+" en la suma y se despeja y.");
 let r=3+i;
 add("Interpretación de datos","Una cantidad aumenta de "+(r*10)+" a "+(r*15)+". ¿En cuánto aumentó?",r*5,[r*15,r*10,r*25],"El aumento absoluto se obtiene restando el valor inicial al final.");
}
window.EDUSABER_BANK_NOVENO_MATEMATICAS=rows.map((q,i)=>({id:"N9-MA-"+String(i+1).padStart(2,"0"),grade:"Noveno",area:"Matemáticas",component:q.component,stimulus:q.stimulus,question:q.question,options:q.opts,correct:q.correct,explanation:q.explanation}));
})();