from django.contrib.auth import get_user_model
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth.models import update_last_login

User=get_user_model()

class RegisterSerializer(serializers.ModelSerializer):
  class Meta:
    model=User
    fields= ['username','email','password','first_name','last_name']
    extra_kwargs= {
      'password': {'write_only':True}
    }
  def create(self,validated_data):
    user=User.objects.create_user(**validated_data)
    return user
  

class CustomLoginSerializer(TokenObtainPairSerializer):

  def validate(self, attrs):
    data = super().validate(attrs)
    update_last_login(None, self.user)
    data['user'] = {
            "username": self.user.username,
            "first_name": self.user.first_name,
            "last_name": self.user.last_name,
            "email": self.user.email or '',
        }

    return data