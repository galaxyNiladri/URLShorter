from django.shortcuts import render, redirect
from django.http import JsonResponse
# Create your views here.
from .models import URLStore
from django.db import transaction
import hashlib
from rest_framework.decorators import api_view
from rest_framework.response import Response


def shorten_url(input_url):
    original_url = input_url
    unique_url = hashlib.md5(f"{original_url}".encode()).hexdigest()[:10]
    return unique_url


@api_view(['GET'])
def home(request):
    return render(request, "url_home.html")


@api_view(['POST'])
def url_short(request):
    if request.method == "POST":
        long_url = request.data.get('url')
        if long_url:
            short_url = shorten_url(long_url)
            print(short_url)
            URLStore.objects.create(input_url=long_url, hash_url=short_url)
            return JsonResponse({"shortUrl": f"http://localhost:8000/{short_url}"})
        else:
            return JsonResponse({"Unable to generate short URL"})


def redirect_input(request, hash):
    try:
        print(request)
        original_url = URLStore.objects.get(hash_url=hash)
        return redirect(original_url.input_url)
    except RuntimeError:
        return JsonResponse({"Unable to get original URL"})
