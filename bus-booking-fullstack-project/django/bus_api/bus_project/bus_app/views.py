from django.shortcuts import render

from django.contrib.auth import authenticate
from rest_framework.permissions import IsAuthenticated
from rest_framework.authtoken.models import Token
from rest_framework import status,generics
from rest_framework.views import APIView
from .serializers import UserSerializer,Busserializer,Bookingserializer
from rest_framework.response import Response
from .models import bus,seat,booking


class RegisterView(APIView):
    def post(self,request):
        serializer = UserSerializer(data = request.data)
        if serializer.is_valid():
            user = serializer.save()
            token,created = Token.objects.get_or_create(user=user)
            return Response({'token':token.key},status=status.HTTP_201_CREATED)
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)
    
class LoginView(APIView):
    def post(self,request):
        username = request.data.get('username')
        password = request.data.get('password')
        user = authenticate(username=username,password=password)
        if user:
            token,created = Token.objects.get_or_create(user=user)
            return Response({'token':token.key,'user_id':user.id},status=status.HTTP_200_OK)
        else:
            return Response({'error':'Invalid Credentials'},status=status.HTTP_401_UNAUTHORIZED)

class BusListCreateView(generics.ListAPIView):
    queryset = bus.objects.all()
    serializer_class = Busserializer

class BusDetailsView(generics.RetrieveUpdateDestroyAPIView):
    queryset = bus.objects.all()
    serializer_class = Busserializer

class BookingView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self,request):
        set_id = request.data.get('seat')
        try:
            seats = seat.objects.get(id=set_id)
            if seats.is_booked:
                return Response({'error':'Seat already boooked'},status=status.HTTP_400_BAD_REQUEST)
            
            seats.is_booked = True
            seats.save()

            bookings = booking.objects.create(
                user = request.user,
                bus = seats.bus,
                seat =seats
                )
            
            serializer = Bookingserializer(bookings)
            return Response(serializer.data,status=status.HTTP_201_CREATED)
        except seat.DoesNotExist:
            return Response({'error':'Invalid seat Id'},status=status.HTTP_400_BAD_REQUEST)
        
class UserBookingView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self,request,user_id):
        if request.user.id != user_id:
            return Response({'error':'Unauthorized'},status=status.HTTP_401_UNAUTHORIZED)
        bookings = booking.objects.filter(user_id=user_id)
        serializer = Bookingserializer(bookings,many=True)
        return Response(serializer.data)
