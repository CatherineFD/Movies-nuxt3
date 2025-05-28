//преобразование типов ts

//Типизация ключей объекта (в обычном случае возвращают string[])
//преобразование, чтобы ts знал, с какими ключами работать

const PersonKeys = {
	age: 'age',
	username: 'username',
	password: 'password',
} as const;

function keys<T extends object>(data: T): Array<keyof T> {
	return Object.keys(data) as Array<keyof T>;
}

const k = keys(PersonKeys);

console.log(k);
