from django.urls import path
from .views import BusListCreateView, RegisterView, LoginView, UserBookingView, BookingView,BusDetailsView

urlpatterns = [
    path('buses/', BusListCreateView.as_view(), name='buses'),
    path('buses/<int:pk>/',BusDetailsView.as_view(),name='buses-details'),
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('user/<int:user_id>/booking/', UserBookingView.as_view(), name='user-bookings'),
    path('booking/', BookingView.as_view(), name='booking'),
]