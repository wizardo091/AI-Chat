import messagingService, { MessagingService } from "./MessagingService";

export class ChatSessionService {
  create(workerId, workerVS, userMessage, fileName, file, user = null) {
    //We need user message to start a new chat session to avoid being creating user sessions all the time
    messagingService.sendMessage(
      MessagingService.TARGET.AUTOPPIA_BACKGROUND,
      "command",
      "chatSession.create",
      {
        workerId: workerId,
        workerVS: workerVS,
        content: userMessage,
        role: "user",
        fileName: fileName,
        file: file,
        user: user,
      }
    );
  }

  changeSelectedSession(chatSessionId) {
    messagingService.sendMessage(
      MessagingService.TARGET.AUTOPPIA_BACKGROUND,
      "command",
      "chatSession.changeSelected",
      { chatSessionId: chatSessionId }
    );
  }

  list() {
    messagingService.sendMessage(
      MessagingService.TARGET.AUTOPPIA_BACKGROUND,
      "command",
      "chatSession.list"
    );
  }

  retrieve(chatSessionId) {
    messagingService.sendMessage(
      MessagingService.TARGET.AUTOPPIA_BACKGROUND,
      "command",
      "chatSession.retrieve",
      { chatSessionId: chatSessionId }
    );
  }

  update(chatSessionId, name) {
    messagingService.sendMessage(
      MessagingService.TARGET.AUTOPPIA_BACKGROUND,
      "command",
      "chatSession.update",
      { chatSessionId: chatSessionId, name: name }
    );
  }

  delete(chatSessionId) {
    messagingService.sendMessage(
      MessagingService.TARGET.AUTOPPIA_BACKGROUND,
      "command",
      "chatSession.delete",
      { chatSessionId: chatSessionId }
    );
  }

  logout() {
    messagingService.sendMessage(
      MessagingService.TARGET.AUTOPPIA_CONTENT,
      "command",
      "redirect.login",
      { status: true }
    );
  }

  goFull() {
    messagingService.sendMessage(
      MessagingService.TARGET.AUTOPPIA_CONTENT,
      "command",
      "redirect.fullPage",
      { status: true }
    );
  }
}

const chatSessionService = new ChatSessionService();
export default chatSessionService;
