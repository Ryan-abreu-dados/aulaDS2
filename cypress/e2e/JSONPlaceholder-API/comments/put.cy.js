
describe('JSONPlaceholder API - Teste de Atualização de comments', () => {
  it('Atualização de um comment', () => {
    cy.request('PUT', 'https://jsonplaceholder.typicode.com/comments/1', {
        id: 1,
        postId: 1,
        name: 'Nome atualizado',
        email: 'atualizado@teste.com',
        body: 'Corpo do comentário atualizado'
    }).then((response) => {

      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('id', 1)
      expect(response.body).to.have.property('postId', 1)
      expect(response.body).to.have.property('name', 'Nome atualizado')
      expect(response.body).to.have.property('email', 'atualizado@teste.com')
      expect(response.body).to.have.property('body', 'Corpo do comentário atualizado')
    })
  })
})
