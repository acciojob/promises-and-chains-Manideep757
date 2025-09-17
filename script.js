//your JS code here. If required.
const form = document.getElementById('userForm');
const ageInput = document.getElementById('age');
const nameInput = document.getElementById('name');
const btn = document.getElementById('btn');


form.addEventListener("submit", function (e){
	e.preventDefault();

	const age = ageInput.value.trim();
	const name1 = nameInput.value.trim();

	if(age == " "||name1 == " "){
		alert("Please enter valid details");
	return;
	}
})
new Promise((resolve,reject)=>{
	setTimeout(()=>{
		if(Number(age)>=18){
			resolve();
		}else{
			reject();
		}
	}).then(()=>{
		alert(`Welcome,${name1}. You can vote`);
	}).catch(()=>{
		alert(`Oh sorry ${name1}. You aren't old enough`);
	});
});


