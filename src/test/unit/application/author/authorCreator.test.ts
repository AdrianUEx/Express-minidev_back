import { expect } from "chai";
import { describe } from "mocha";
import { AuthorRepositoryInterface } from "../../../../domain/repositories/authorRepository.interface";
import sinon from "sinon";
import { AuthorCreator } from "../../../../application/use-cases/authors";
import { Author } from "../../../../domain/models/author";

describe('New author creation', () => {

    let authorRepositoryInterface: AuthorRepositoryInterface;
    let useCase: AuthorCreator;
    let author: Author;

    beforeEach(()=> {
        authorRepositoryInterface = {
            find: sinon.stub(),
            findById: sinon.stub(),
            create: sinon.stub().resolves(author),
            update: sinon.stub(),
            delete: sinon.stub(),
        };
        author = {
            id: 0,
            name: "Test",
            lastname: "TestLastname",
            birthDate: new Date("01/10/1998"),
            nationality: "Spanish",
            biography: "Lorem ipsum dolor sit amet, consectetur adipiscit elit."
        }

        useCase = new AuthorCreator(authorRepositoryInterface); // We instantiate the useCase as if we were in the Infrastructure layer.
    })
    
    it('must create a new author and not return a result whether it worked or not', async () => {

        const result = await useCase.run(author);
        expect(result).to.be.undefined;
        sinon.assert.calledOnce(authorRepositoryInterface.create as sinon.SinonStub);
    })


})