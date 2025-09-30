import messagingService, { MessagingService } from "./MessagingService";

export class UserService {
  user() {
    messagingService.sendMessage(
      MessagingService.TARGET.AUTOPPIA_BACKGROUND,
      "command",
      "user.initialized"
    );
  }
}

const userService = new UserService();
export default userService;
