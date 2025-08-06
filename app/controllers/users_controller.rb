class UsersController < ApplicationController
  def new
    @user = User.new
  end

  def create
    @user = User.new(user_params)
    Rails.logger.info "Attempting to create user with params: #{user_params.inspect}"
    if @user.save
      session[:user_id] = @user.id
      redirect_to root_path, notice: "Account created successfully."
    else
      Rails.logger.error "User creation failed: #{@user.errors.full_messages.join(', ')}"
      flash.now[:alert] = "Failed to create account." + " " + @user.errors.full_messages.join(", ")
      render :new
    end
  end

  private
  def user_params
    params.require(:user).permit(:username, :email, :password)
  end
end
