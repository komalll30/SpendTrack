const $ = id => document.getElementById(id);
let expenses = JSON.parse(localStorage.getItem('spendtrack') || '[]');
const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'}).format(n);
function render(){
 $('total').textContent=money(expenses.reduce((sum,e)=>sum+e.amount,0));
 $('items').replaceChildren();
 if(!expenses.length){$('items').textContent='No expenses yet.';}
 expenses.forEach((e,i)=>{
  const li=document.createElement('li'), label=document.createElement('span'), button=document.createElement('button');
  label.textContent=`${e.name} · ${e.category} · ${money(e.amount)}`;
  button.textContent='Delete';button.onclick=()=>{expenses.splice(i,1);save();};
  li.append(label,button);$('items').append(li);
 });
}
function save(){localStorage.setItem('spendtrack',JSON.stringify(expenses));render();}
$('form').addEventListener('submit',event=>{event.preventDefault();const name=$('name').value.trim(),amount=Number($('amount').value);if(!name||!Number.isFinite(amount)||amount<=0)return;expenses.push({name,amount,category:$('category').value});save();event.target.reset();});
render();
