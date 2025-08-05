Rails.application.routes.draw do
  root "home#index"
  resource 'messages', :only => [:create]

  get '/login', to: 'sessions#new', as: 'login'
  post '/signup', to: 'users#create', as: 'signup'
  post '/login', to: 'sessions#create'
  get '/signup', to: 'users#new'
  delete '/logout', to: 'sessions#destroy', as: 'logout'  

  mount ActionCable.server ,at: '/cable'
end