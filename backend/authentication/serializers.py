from rest_framework import serializers
from django.contrib.auth import get_user_model

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'email', 'username', 'is_customer', 'is_admin', 'phone', 'address', 'city', 'zip_code')
        read_only_fields = ('id', 'email', 'is_customer', 'is_admin')

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)
    
    class Meta:
        model = User
        fields = ('email', 'username', 'password', 'phone', 'address', 'city', 'zip_code')
        extra_kwargs = {
            'phone': {'required': False},
            'address': {'required': False},
            'city': {'required': False},
            'zip_code': {'required': False},
        }
        
    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User.objects.create_user(
            email=validated_data['email'],
            username=validated_data['username'],
            password=password,
            is_admin=False,
            is_customer=True,
            phone=validated_data.get('phone', ''),
            address=validated_data.get('address', ''),
            city=validated_data.get('city', ''),
            zip_code=validated_data.get('zip_code', ''),
        )
        return user
