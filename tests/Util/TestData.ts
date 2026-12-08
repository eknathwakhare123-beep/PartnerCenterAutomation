// export function generateRandomEmail(): string {
//     const radomNumber = Math.floor(Math.random()*100);
//     return `testuser${Date.now()}@yopmail.com`;

// }

export function generateRandomEmail(): string {
    const radomNumber = Math.floor(Math.random()*1000);
    return `testuser${radomNumber}@yopmail.com`
    
}
export function generateRandomCompany(): string {
    const radomNumber = Math.floor(Math.random()*1000);
     return `Soft tech ${radomNumber}`
}

export function generateRandomLastname(): string{
    const radomNumber = Math.floor(Math.random()*1000);
    return `Tester ${radomNumber}`
}
