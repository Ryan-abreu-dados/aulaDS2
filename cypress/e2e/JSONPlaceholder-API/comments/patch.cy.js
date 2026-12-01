
describe('JSONPlaceholder API - Teste de Atualização parcial (PATCH) de comments', () => {
  it('Atualização parcial de um comment (apenas o body)', () => {
    cy.request('PATCH', 'https://jsonplaceholder.typicode.com/comments/1', {
        body: 'Somente o corpo foi atualizado via PATCH'
    }).then((response) => {

      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('id', 1)
      // O PATCH mantém os demais campos originais e altera apenas o enviado
      expect(response.body).to.have.property('postId', 1)
      expect(response.body).to.have.property('email', 'Eliseo@gardner.biz')
      expect(response.body).to.have.property('body', 'Somente o corpo foi atualizado via PATCH')
    })
  })

  it('Atualização parcial de um comment (apenas o name)', () => {
    cy.request('PATCH', '/comments/1', {
        name: 'Apenas o nome mudou'
    }).then((response) => {

      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('id', 1)
      expect(response.body).to.have.property('name', 'Apenas o nome mudou')
    })
  })
})
