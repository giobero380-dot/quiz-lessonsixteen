const emailRaw=prompt("შეიყვანეთ თქვენი ელფოსტა:")
const email = emailRaw.trim().toLowerCase();
const atIndex = email.indexOf("@");
const login = email.slice(0,atIndex);
const domain = email.slice(atIndex+1);
const isGmail = domain.indexOf("@gmail.com");
const hiddenEmail = `${login[0]}***@${domain}`;
console.log (`ელფოსტა: ${email}`);
console.log(`სიგრძე: ${email.length}`);
console.log(`სახელი: ${login}`);
console.log(`დომენი: ${domain}`);
console.log(`Gmail-ია: ${isGmail}`);
console.log(`დამალული: ${hiddenEmail}`);
const hasAt = email.includes("@");
console.log(`@ აქვს: ${hasAt}`);
const dotIndex = domain.indexOf(".");
const providerRaw = domain.slice(0, dotIndex);
const provider = providerRaw[0].toUpperCase() + providerRaw.slice(1);
console.log(`პროვაიდერი: ${provider}`);
alert(`მადლობა! სიახლეებს გამოგიგზავნით მისამართზე ${hiddenEmail}.`);







