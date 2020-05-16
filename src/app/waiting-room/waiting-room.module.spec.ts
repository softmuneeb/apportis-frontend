import { WaitingRoomModule } from './waiting-room.module';

describe('WaitingRoomModule', () => {
  let waitingRoomModule: WaitingRoomModule;

  beforeEach(() => {
    waitingRoomModule = new WaitingRoomModule();
  });

  it('should create an instance', () => {
    expect(waitingRoomModule).toBeTruthy();
  });
});
