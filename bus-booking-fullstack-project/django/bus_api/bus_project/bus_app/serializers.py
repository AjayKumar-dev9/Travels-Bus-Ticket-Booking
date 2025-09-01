from rest_framework import serializers
from .models import bus,seat,booking
from django.contrib.auth.models import User

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only = True)

    class Meta:
        model = User
        fields = ['username','email','password']

    def create(self, validated_data):
        user = User.objects.create_user(
            username= validated_data['username'],
            email= validated_data['email'],
            password= validated_data['password']    
        )
        return user

class Seatserializer(serializers.ModelSerializer):
    class Meta:
        model = seat
        fields = ['id','seat_number','is_booked']

class Busserializer(serializers.ModelSerializer):
    seats = Seatserializer(many=True,read_only=True)
    class Meta:
        model = bus
        fields = '__all__'

        
class Bookingserializer(serializers.ModelSerializer):
    bus = serializers.StringRelatedField()
    seat = serializers.StringRelatedField()
    user = serializers.StringRelatedField()

    class Meta:
        model = booking
        fields = '__all__'
        read_only_fields = ['user','booking_time','seat','bus']