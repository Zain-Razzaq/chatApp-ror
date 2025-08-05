class MessagesController < ApplicationController
  before_action :authenticate_user!
  
  def create
    @message = Message.new(message_params)
    @message.user = current_user
    if @message.save
      ActionCable.server.broadcast 'chatroom_channel' , {
        message: {
          content: @message.content,
          user_id: @message.user.id,
          username: @message.user.username,
        }
      }
      head :ok
    end
  end
  private
  def message_params
    params.require(:message).permit(:content)
  end
end