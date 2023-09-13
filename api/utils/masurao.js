import fetch from "node-fetch";

const getEmployees = async (token) => {
  const result = await fetch('https://masurao.fr/api/employees', {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'X-Group-Authorization': '0cc45dd81469453a78c38a6cde435748',
      Authorization : 'Bearer ' + token
    }
  });
  if (result.status == 200)
    return result.json();
  else
    throw "Masurao /api/employees failed"
}

const getMe = async (token) => {
  const result = await fetch(`https://masurao.fr/api/employees/me`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'X-Group-Authorization': '0cc45dd81469453a78c38a6cde435748',
      Authorization: 'Bearer ' + token
    }
  });
  if (result.status == 200)
    return result.json();
  throw `Masurao /api/employees/me failed`
}

const getEmployee = async (token, id) => {
  const result = await fetch(`https://masurao.fr/api/employees/${id}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'X-Group-Authorization': '0cc45dd81469453a78c38a6cde435748',
      Authorization: 'Bearer ' + token
    }
  });
  if (result.status == 200)
    return result.json();
  throw `Masurao /api/employees/${id} failed`
}

const getLeaders = async (token) => {
  const result = await fetch(`https://masurao.fr/api/employees/leaders`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'X-Group-Authorization': '0cc45dd81469453a78c38a6cde435748',
      Authorization: 'Bearer ' + token
    }
  });
  if (result.status == 200)
    return result.json();
  throw `Masurao /api/employees/${id} failed`
}

const postLogin = async (body) => {
  const result = await fetch('https://masurao.fr/api/employees/login', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Group-Authorization': '0cc45dd81469453a78c38a6cde435748',
    },
    body: JSON.stringify(body)
  });
  if (result.status == 200)
    return result.json();
  throw "Masurao /api/employees/login failed"
}

export { getEmployees, getEmployee, getMe, getLeaders, postLogin };
