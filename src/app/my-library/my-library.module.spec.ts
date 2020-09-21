import { MyLibraryModule } from './my-library.module';

describe('MyLibraryModule', () => {
  let myLibraryModule: MyLibraryModule;

  beforeEach(() => {
    myLibraryModule = new MyLibraryModule();
  });

  it('should create an instance', () => {
    expect(myLibraryModule).toBeTruthy();
  });
});
