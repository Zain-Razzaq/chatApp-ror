class HomeController < ApplicationController
  before_action :authenticate_user!
  def index
    @messages = Message.all
    @message = Message.new
  end
end
