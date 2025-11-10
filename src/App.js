export default function App(){
  const deleteUser = async () => {
    try {
      const response = await fetch("http://localhost:3000/users/361a",
      {
        method : "DELETE"
      });
      if (response.status !== 404) { //se nao der o error 404 mostra a mensagem
        console.log("!! Usuário removido com sucesso !!");
      }else{
        console.log("ID do usuário inexistente")
      }
    } catch (error) { // se nao for nenhum das duas condicionais acima aparece a mensagem abaixo
      console.error("ERROR: erro ao remover usuário");
    }
  }
  return <button onClick={deleteUser}>Deletar</button>
}