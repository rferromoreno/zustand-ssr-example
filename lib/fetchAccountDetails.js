'use server';

export async function fetchAccountDetails() {
  console.log('fetching account details');
  const res = await fetch('http://localhost:3000/api/account', {
    headers: {
      'Content-Type': 'application/json'
    },
    cache: 'no-store'
  }).then(response => response.json());

  console.log(res);
  return res;
}
